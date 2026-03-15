const reels = [
  {
    username: "techwithankit",
    likeCount: 12450,
    isLiked: false,
    commentCount: 320,
    caption: "Top 5 AI tools every student should try in 2026 🤖",
    video: "./videos/video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/11.jpg",
    shareCount: 410,
    isFollowed: false
  },
  {
    username: "travelvibes",
    likeCount: 8930,
    isLiked: true,
    commentCount: 210,
    caption: "Sunset view from the mountains 🌄",
    video: "./videos/video2.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/21.jpg",
    shareCount: 180,
    isFollowed: true
  },
  {
    username: "foodiezone",
    likeCount: 15600,
    isLiked: false,
    commentCount: 540,
    caption: "Street food tour in Delhi 😋",
    video: "./videos/video3.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/32.jpg",
    shareCount: 600,
    isFollowed: false
  },
  {
    username: "fitnessdaily",
    likeCount: 10200,
    isLiked: true,
    commentCount: 260,
    caption: "Morning workout routine 💪",
    video: "./videos/video4.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/44.jpg",
    shareCount: 300,
    isFollowed: true
  },
  {
    username: "codinglife",
    likeCount: 7200,
    isLiked: false,
    commentCount: 150,
    caption: "When your code finally works 😅",
    video: "./videos/video5.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/55.jpg",
    shareCount: 120,
    isFollowed: false
  },
  {
    username: "natureframe",
    likeCount: 13400,
    isLiked: true,
    commentCount: 430,
    caption: "Peaceful waterfall sounds 🌊",
    video: "./video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/45.jpg",
    shareCount: 390,
    isFollowed: true
  },
  {
    username: "dailyhumor",
    likeCount: 19800,
    isLiked: false,
    commentCount: 760,
    caption: "Expectation vs reality 😂",
    video: "./video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/66.jpg",
    shareCount: 920,
    isFollowed: false
  },
  {
    username: "photographyhub",
    likeCount: 8700,
    isLiked: true,
    commentCount: 210,
    caption: "Golden hour photography tips 📸",
    video: "./video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/30.jpg",
    shareCount: 250,
    isFollowed: false
  },
  {
    username: "musicbeats",
    likeCount: 14200,
    isLiked: false,
    commentCount: 500,
    caption: "New remix dropping soon 🎧",
    video: "./video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/70.jpg",
    shareCount: 640,
    isFollowed: true
  },
  {
    username: "campuslife",
    likeCount: 6600,
    isLiked: true,
    commentCount: 140,
    caption: "College memories never fade 🎓",
    video: "./video1.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/52.jpg",
    shareCount: 95,
    isFollowed: false
  }
];

var sum=''

reels.forEach(function(elem){
    sum=sum+`<div class="reel">

<video autoplay loop muted src="${elem.video}"></video>

<!-- bottom section -->
<div class="bottom">

<div class="user">
<img src="${elem.userprofile}"
alt="">
<h4>${elem.username}</h4>
<button>${elem.isFollowed?'Unfollow':'Follow'}</button>
</div>

<h3>${elem.caption}</h3>

</div>

<!-- right section -->
<div class="right">

<div class="like">
<h4 class="like-icon icon">
${elem.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}
</h4>
<h6>${elem.likeCount}</h6>
</div>

<div class="comment">
<h4 class="comment-icon icon">
<i class="ri-chat-3-line"></i>
</h4>
<h6>${elem.commentCount}</h6>
</div>

<div class="share">
<h4 class="share-icon icon">
<i class="ri-share-forward-line"></i>
</h4>
<h6>${elem.shareCount}</h6>
</div>

<div class="menu">
<h4 class="menu-icon icon">
<i class="ri-more-2-fill"></i>
</h4>

</div>

</div>

</div>`
})

var allReels=document.querySelector('.all-reels')

allReels.innerHTML=sum