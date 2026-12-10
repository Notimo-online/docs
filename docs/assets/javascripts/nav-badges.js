var NOTIMO_TAB_BADGES = {
    "MCP": "alpha"
}

document$.subscribe(function () {
    var links = document.querySelectorAll(".md-tabs__link")

    Array.prototype.forEach.call(links, function (link) {
        if (link.querySelector(".notimo-badge")) return

        var label = link.textContent.trim()
        var badgeText = NOTIMO_TAB_BADGES[label]
        if (!badgeText) return

        var badge = document.createElement("span")
        badge.className = "notimo-badge"
        badge.textContent = badgeText
        link.appendChild(badge)
    })
})
