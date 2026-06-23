var posts=["posts/39371/","posts/2138575790/","posts/23825/","posts/738064899/","posts/3937128996/","posts/3937128997/","posts/1736733154/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };