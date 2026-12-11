
const hiddenBlogs = document.querySelectorAll('.hiddenBlogs');
const loadMoreBtn = document.querySelector('.loadMoreBtn');


loadMoreBtn.addEventListener("click", function () {
    for (const hiddenBlog of hiddenBlogs) {
        hiddenBlog.style.display = "block";
    };

    loadMoreBtn.style.display = "none";
})
