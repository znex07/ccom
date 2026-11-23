import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from fastapi.testclient import TestClient

import studio_app.main as main_mod


class TestSocialFeatures(unittest.TestCase):
    def setUp(self):
        self.tmp_dir = TemporaryDirectory()
        tmp_path = Path(self.tmp_dir.name)
        self.orig_members = main_mod.MEMBERS_FILE
        self.orig_posts = main_mod.POSTS_FILE
        main_mod.MEMBERS_FILE = tmp_path / "studio_members.json"
        main_mod.POSTS_FILE = tmp_path / "studio_posts.json"
        self.client = TestClient(main_mod.app)

    def tearDown(self):
        main_mod.MEMBERS_FILE = self.orig_members
        main_mod.POSTS_FILE = self.orig_posts
        self.tmp_dir.cleanup()

    def test_google_login_avatar_anime_notepad_feed_and_friends(self):
        # 1. Google Login (Demo mode)
        res = self.client.post(
            "/api/auth/google",
            json={"demo_email": "sora.tanaka@gmail.com", "demo_name": "sora_tanaka"},
        )
        self.assertEqual(res.status_code, 200)
        user = res.json()["user"]
        self.assertEqual(user["auth_provider"], "google")
        headers = {"Authorization": f"Bearer {user['token']}"}

        # 2. Customize Cute Avatar
        av_res = self.client.put(
            "/api/profile/avatar",
            headers=headers,
            json={
                "base": "bunny",
                "eyes": "lovestruck",
                "mouth": "cat",
                "accessory": "bow",
                "bgColor": "#fce7f3",
                "bodyColor": "#f9a8d4",
            },
        )
        self.assertEqual(av_res.status_code, 200)
        self.assertEqual(av_res.json()["user"]["avatar_config"]["base"], "bunny")

        # 3. Anime List CRUD & Notepad
        add_res = self.client.post(
            "/api/anime-list",
            headers=headers,
            json={"title": "Frieren", "status": "Watching", "episodes_watched": 4, "total_episodes": 28, "score": 10},
        )
        self.assertEqual(add_res.status_code, 200)
        item_id = add_res.json()["item"]["id"]

        patch_res = self.client.patch(
            f"/api/anime-list/{item_id}",
            headers=headers,
            json={"episodes_watched": 5},
        )
        self.assertEqual(patch_res.status_code, 200)
        self.assertEqual(patch_res.json()["item"]["episodes_watched"], 5)

        pad_res = self.client.put("/api/notepad", headers=headers, json={"content": "Episode 5 was cozy!"})
        self.assertEqual(pad_res.status_code, 200)
        get_pad = self.client.get("/api/notepad", headers=headers)
        self.assertEqual(get_pad.json()["content"], "Episode 5 was cozy!")

        # 4. Story Post Feed & Like
        post_res = self.client.post(
            "/api/posts",
            headers=headers,
            json={"content": "Watching Frieren with hot cocoa!", "mood": "blissful", "anime_tag": "Frieren"},
        )
        self.assertEqual(post_res.status_code, 200)
        post_id = post_res.json()["post"]["id"]

        like_res = self.client.post(f"/api/posts/{post_id}/like", headers=headers)
        self.assertEqual(like_res.status_code, 200)
        self.assertTrue(like_res.json()["liked"])
        self.assertEqual(like_res.json()["likes_count"], 1)

        # 5. Search & Follow Friends
        search_res = self.client.get("/api/users/search?q=mochi", headers=headers)
        self.assertEqual(search_res.status_code, 200)
        users = search_res.json()["users"]
        self.assertTrue(any(u["handle"] == "mochi_reader" for u in users))

        follow_res = self.client.post("/api/users/mochi_reader/follow", headers=headers)
        self.assertEqual(follow_res.status_code, 200)
        self.assertTrue(follow_res.json()["is_following"])

        following_feed = self.client.get("/api/posts?filter=following", headers=headers)
        self.assertEqual(following_feed.status_code, 200)
        self.assertGreaterEqual(len(following_feed.json()["posts"]), 1)


if __name__ == "__main__":
    unittest.main()
