const seconds = 2;

setInterval(spawnSnowflake, seconds * 1000);

function spawnSnowflake () {
    let snowflake = document.createElement('span');
    
    snowflake.innerText = "❄";
    snowflake.style.left = Math.random() * window.innerWidth + 'px';

    snowflakesContainer.appendChild(snowflake);

    setTimeout (() => snowflake.remove(), 5000)
}