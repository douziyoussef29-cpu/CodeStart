
// CodeStart - JavaScript

function showMessage(course) {
    const messages = {
        HTML: "Welcome to HTML Basics! Start learning how to build web pages.",
        CSS: "Welcome to CSS Basics! Learn how to style beautiful websites.",
        JavaScript: "Welcome to JavaScript Basics! Learn how to make websites interactive."
    };

    alert(messages[course] || "Welcome to CodeStart!");
}
