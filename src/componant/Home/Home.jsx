import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [postsList, setPosts] = useState([]); 

  useEffect(() => {
    GetAllPosts();
  }, []);

  async function GetAllPosts() {
    try {
      let { data } = await axios.get(
        `https://linked-posts.routemisr.com/posts?limit=50`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      if (data.message === "success") {
        setPosts(data.posts);
      }
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="w-3/4 mx-auto">
      {postsList?.map((post) => {
        let { _id, body, image, user, createdAt } = post;
        return (
          <div key={_id} className="cardItem rounded-3xl bg-white">
            <div className="cardItem-Avater">
              <div className="flex items-center gap-4">
                <img
                  className="w-10 h-10 rounded-full"
                  src={user?.photo}
                  alt=""
                />
                <div className="font-medium dark:text-white">
                  <div>{user?.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Joined in August 2014
                  </div>
                </div>
              </div>
            </div>
            <p className="text-zinc-600">{body}</p>
            <img src={image} className="w-full rounded" alt="" />
          </div>
        );
      })}
    </div>
  );
}

