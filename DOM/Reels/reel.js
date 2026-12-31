
const reels = [
    {
        username: "rohan.dev",
        likeCount: 12400,
        isLiked: false,
        commentCount: 342,
        caption: "Building something new every day 💻",
        video: "1.mp4",
        userprofile: "https://i.pravatar.cc/150?img=12",
        shareCount: 125,
        isFollowed: true
    },
    {
        username: "ananya.travels",
        likeCount: 28500,
        isLiked: true,
        commentCount: 518,
        caption: "Somewhere in the mountains 🏔️",
        video: "2.mp4",
        userprofile: "https://i.pravatar.cc/150?img=47",
        shareCount: 284,
        isFollowed: false
    },
    {
        username: "arjun.fitness",
        likeCount: 18300,
        isLiked: false,
        commentCount: 276,
        caption: "Consistency is everything 💪",
        video: "3.mp4",
        userprofile: "https://i.pravatar.cc/150?img=15",
        shareCount: 198,
        isFollowed: true
    },
    {
        username: "sneha.creates",
        likeCount: 9700,
        isLiked: true,
        commentCount: 189,
        caption: "A little creativity goes a long way 🎨",
        video: "4.mp4 ",
        userprofile: "https://i.pravatar.cc/150?img=44",
        shareCount: 87,
        isFollowed: false
    },
    {
        username: "vikram.visuals",
        likeCount: 45200,
        isLiked: false,
        commentCount: 892,
        caption: "Golden hour through my lens 📸",
        video: "5.mp4",
        userprofile: "https://i.pravatar.cc/150?img=33",
        shareCount: 456,
        isFollowed: true
    },
    {
        username: "priya.kitchen",
        likeCount: 22100,
        isLiked: true,
        commentCount: 415,
        caption: "Homemade food hits different 🍝",
        video: "6.mp4",
        userprofile: "https://i.pravatar.cc/150?img=45",
        shareCount: 231,
        isFollowed: false
    },
    {
        username: "kabir.music",
        likeCount: 35700,
        isLiked: false,
        commentCount: 623,
        caption: "A quick guitar session 🎸",
        video: "7.mp4",
        userprofile: "https://i.pravatar.cc/150?img=11",
        shareCount: 312,
        isFollowed: true
    },
    {
        username: "riya.daily",
        likeCount: 14300,
        isLiked: false,
        commentCount: 234,
        caption: "A day in my life ✨",
        video: "8.mp4",
        userprofile: "https://i.pravatar.cc/150?img=48",
        shareCount: 156,
        isFollowed: false
    },
    {
        username: "aditya.tech",
        likeCount: 31200,
        isLiked: true,
        commentCount: 567,
        caption: "My developer setup 🚀",
        video: "9.mp4",
        userprofile: "https://i.pravatar.cc/150?img=13",
        shareCount: 378,
        isFollowed: true
    },
    {
        username: "meera.nature",
        likeCount: 19800,
        isLiked: false,
        commentCount: 321,
        caption: "Peace in the middle of nature 🌿",
        video: "10.mp4",
        userprofile: "https://i.pravatar.cc/150?img=49",
        shareCount: 205,
        isFollowed: false
    }
];
let allreels = document.querySelector('.all-reels');

function addData(){
    sum ="";
reels.forEach(function(val,idx){
    sum = sum + `   <div class="reel">
                    <video autoplay loop muted src="${val.video}"></video>
                    <div class="bottom">
                        <div class="user">
                            <img src="${val.userprofile}" alt="">
                            <h4>${val.username}</h4>
                            <button>${val.isFollowed?'Unfollow':'Follow'}</button>
                        </div>
                        
                        <h3>${val.caption}</h3>
                    </div>
                    <div class="right">
                        <div id="${idx}" class="like">
                            <h4 class="like-icon ">${val.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}
                            
                            </h4>
                            <h6>${val.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon ">
                            <i class="ri-chat-3-line"></i>
                            </h4>
                            <h6>${val.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon ">
                            <i class="ri-share-forward-line"></i>
                            </h4>
                            <h6>${val.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon ">
                            <i class="ri-more-2-fill"></i>
                            </h4>
                            
                        </div>
                    </div>
                </div> `
})



allreels.innerHTML=sum;
}

addData();

allreels.addEventListener('click',function(val){
    if(reels[val.target.id].isLiked=== true){
        reels[val.target.id].isLiked = false;
        reels[val.target.id].likeCount--;
          addData();
    }
    else{
        reels[val.target.id].isLiked = true;
         reels[val.target.id].likeCount++;
         addData();
    }
    
  
})