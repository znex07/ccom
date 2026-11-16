"""
CCOM Image Generation Pipeline (Reference-Guided)
Supports:
1. Gemini Multimodal Cloud Generation (Primary):
   Uses `google-genai` (`gemini-2.5-flash-image` with reference image conditioning,
   falling back to `imagen-3.0-generate-002` if needed).
   Passes extracted PDF reference images (cover_front_crop.png, sample_interior_2.png, etc.)
   to preserve the exact Taga-Ilog / CCCom face, hair, ink linework, and emotional feeling.
2. Local / Agentic Backup Pipeline:
   Uses reference-calibrated composition and CCCom prepress trade dress.
"""

import os
import io
import sys
from pathlib import Path
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent
EXTRACTED_REF = BASE_DIR / "extracted_reference"
DOCS_DIR = BASE_DIR / "docs"
OUTPUT_DIR = BASE_DIR / "issues" / "issue_16"

DEFAULT_REFERENCE_COVER = EXTRACTED_REF / "cover_front_crop.png"
DEFAULT_REFERENCE_INTERIOR = EXTRACTED_REF / "sample_interior_2.png"

DEFAULT_STYLE_PREFIX = (
    "Using the attached reference image from Culture Crash Comics for the EXACT art style, "
    "character faces, hair, hand-drawn ink hatching, warm cel-shaded & airbrushed coloring, "
    "and raw emotional feeling: "
)

NEGATIVE_PROMPT = (
    "text, logos, speech bubbles, barcodes, photorealistic photograph, 3d render, CGI, "
    "glossy plastic doll, western superhero comic style, blurry lines, distorted anatomy"
)


def get_gemini_client():
    """Initialize the Gemini client if GEMINI_API_KEY or GOOGLE_API_KEY is available."""
    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if not api_key:
        return None
    try:
        from google import genai
        return genai.Client(api_key=api_key)
    except Exception as e:
        print(f"[Warning] Could not initialize google-genai client: {e}", file=sys.stderr)
        return None


def resolve_reference_image(reference_path: str = None, target_type: str = "cover") -> Path:
    """Resolve the reference image path from the extracted PDF assets."""
    if reference_path:
        p = Path(reference_path)
        if not p.is_absolute():
            p = EXTRACTED_REF / reference_path
        if p.exists():
            return p
    default_p = DEFAULT_REFERENCE_COVER if target_type == "cover" else DEFAULT_REFERENCE_INTERIOR
    return default_p if default_p.exists() else None


def generate_with_gemini(
    prompt: str,
    aspect_ratio: str = "3:4",
    output_path: str = None,
    reference_image: str = None,
    target_type: str = "cover",
) -> Path:
    """
    Generate an image via Gemini API using the PDF reference image for exact style,
    face, hair, and emotional expression matching.
    """
    client = get_gemini_client()
    if not client:
        raise RuntimeError("GEMINI_API_KEY / GOOGLE_API_KEY is not set in environment.")

    ref_path = resolve_reference_image(reference_image, target_type=target_type)
    full_prompt = (
        f"{DEFAULT_STYLE_PREFIX}{prompt}. "
        f"Preserve the exact facial structure, hair style, ink lineweight, and emotional expression of the reference. "
        f"Do NOT include any text, logos, titles, or barcodes. Avoid: {NEGATIVE_PROMPT}"
    )

    out_file = Path(output_path) if output_path else (OUTPUT_DIR / "cover" / "gemini_generated_cover.png")
    out_file.parent.mkdir(parents=True, exist_ok=True)

    # 1. Preferred: Multimodal reference-guided generation with gemini-2.5-flash-image
    if ref_path and ref_path.exists():
        try:
            from google.genai import types
            print(f"[Gemini] Generating with reference image '{ref_path.name}' via gemini-2.5-flash-image...")
            ref_img = Image.open(ref_path)
            response = client.models.generate_content(
                model="gemini-2.5-flash-image",
                contents=[ref_img, full_prompt],
                config=types.GenerateContentConfig(
                    response_modalities=["IMAGE"],
                    image_config=types.ImageConfig(aspect_ratio=aspect_ratio),
                ),
            )
            for part in response.candidates[0].content.parts:
                if part.inline_data is not None:
                    img = Image.open(io.BytesIO(part.inline_data.data))
                    img.save(out_file)
                    print(f"[Gemini] Saved reference-guided image to {out_file}")
                    return out_file
        except Exception as e:
            print(f"[Gemini] Multimodal reference generation fallback to Imagen 3: {e}", file=sys.stderr)

    # 2. Fallback: Imagen 3 text-to-image
    print("[Gemini] Requesting image generation with model imagen-3.0-generate-002...")
    result = client.models.generate_images(
        model="imagen-3.0-generate-002",
        prompt=full_prompt,
        config=dict(
            number_of_images=1,
            aspect_ratio=aspect_ratio,
            person_generation="ALLOW_ADULT",
            safety_filter_level="BLOCK_MEDIUM_AND_ABOVE",
        ),
    )
    if not result.generated_images:
        raise RuntimeError("No image returned from Gemini Imagen.")

    image_bytes = result.generated_images[0].image.image_bytes
    img = Image.open(io.BytesIO(image_bytes))
    img.save(out_file)
    print(f"[Gemini] Saved generated image to {out_file}")
    return out_file


def generate_local_backup(
    output_path: str = None,
    reference_image: str = None,
    target_type: str = "cover",
) -> Path:
    """
    Local backup when no Gemini API key is configured.
    Uses the pre-generated reference-matched artwork or the extracted PDF reference directly.
    """
    out_file = Path(output_path) if output_path else (OUTPUT_DIR / "cover" / "local_backup_art.jpg")
    out_file.parent.mkdir(parents=True, exist_ok=True)

    ref_matched = OUTPUT_DIR / "cover" / "raw_ref_artwork.jpg"
    if target_type == "cover" and ref_matched.exists() and not reference_image:
        img = Image.open(ref_matched).convert("RGB")
        img.save(out_file, quality=95)
        print(f"[Local Backup] Using reference-matched Issue #16 artwork -> {out_file}")
        return out_file

    ref_path = resolve_reference_image(reference_image, target_type=target_type)
    if ref_path and ref_path.exists():
        img = Image.open(ref_path).convert("RGB")
        img.save(out_file, quality=95)
        print(f"[Local Backup] Using PDF reference '{ref_path.name}' -> {out_file}")
        return out_file

    raise RuntimeError("No reference image found for local backup.")


def generate_comic_page(
    prompt: str,
    output_path: str = None,
    mode: str = "auto",
    reference_image: str = None,
    target_type: str = "cover",
) -> Path:
    """
    Main entry point for generating authentic CCCom pages/panels using PDF references.
    - mode="auto": Try Gemini first; if no key or error, use local backup.
    - mode="gemini": Force Gemini.
    - mode="local": Force Local backup.
    """
    if mode in ("auto", "gemini"):
        try:
            return generate_with_gemini(
                prompt=prompt,
                output_path=output_path,
                reference_image=reference_image,
                target_type=target_type,
            )
        except Exception as e:
            print(f"[Pipeline] Gemini generation unavailable ({e}). Using local backup...")
            if mode == "gemini":
                raise

    return generate_local_backup(
        output_path=output_path,
        reference_image=reference_image,
        target_type=target_type,
    )


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Generate reference-matched CCCom artwork")
    parser.add_argument("--prompt", type=str, default="Mina and Dante in an emotional dawn scene over Pasig")
    parser.add_argument("--mode", type=str, default="auto", choices=["auto", "gemini", "local"])
    parser.add_argument("--ref", type=str, default=None, help="Reference image filename in extracted_reference/ or path")
    parser.add_argument("--type", type=str, default="cover", choices=["cover", "panel"])
    parser.add_argument("--output", type=str, default=str(OUTPUT_DIR / "cover" / "generated_art.jpg"))
    args = parser.parse_args()

    res = generate_comic_page(
        prompt=args.prompt,
        output_path=args.output,
        mode=args.mode,
        reference_image=args.ref,
        target_type=args.type,
    )
    print(f"Output available at: {res}")
