function createPost() {
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if(title === "" || content === "") return;

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h2>${title}</h2>
        <p>${content}</p>

        <input type="text" class="commentInput" placeholder="Add Comment">
        <button onclick="addComment(this)">Comment</button>

        <div class="comments"></div>
    `;

    document.getElementById("posts").appendChild(post);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function addComment(btn){
    let commentText = btn.previousElementSibling.value;

    if(commentText === "") return;

    let comment = document.createElement("p");
    comment.className = "comment";
    comment.textContent = commentText;

    btn.nextElementSibling.appendChild(comment);

    btn.previousElementSibling.value = "";
}
