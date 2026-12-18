function fetchPosts(callback) {
    setTimeout(function () {
        const posts = [
            { id: 1, title: "첫 번째 게시글" },
            { id: 2, title: "두 번째 게시글" },
        ];
        callback(posts);
    }, 1500);
}

function p(posts) {
    for (let i = 0 ; i < posts.length ; i++) {
        console.log(`게시글 ${posts[i].id}: ${posts[i].title}`)
    }
    
}

fetchPosts(p)