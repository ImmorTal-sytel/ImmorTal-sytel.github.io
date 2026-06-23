var posts=["posts/2138575790/","posts/23825/","posts/1736733154/","posts/738064899/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };