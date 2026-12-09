function renderInterface(root) {
    root.innerHTML = `
        <div style="
            background: #10131d;
            color: white;
            min-height: 100%;
            padding: 25px;
            font-family: Arial, sans-serif;
            box-sizing: border-box;
        ">
            <h1 style="color: #65aaff;">
                RescandellOS 2.1
            </h1>

            <p>JavaScript успешно загружен!</p>

            <div style="
                background: #1c2333;
                padding: 15px;
                border-radius: 12px;
                margin-top: 20px;
            ">
                <h3>Тестовая панель</h3>

                <p id="status">Статус: ожидание</p>

                <button id="testButton" style="
                    background: #3478f6;
                    color: white;
                    border: none;
                    padding: 12px 20px;
                    border-radius: 8px;
                    cursor: pointer;
                ">
                    Проверить кнопку
                </button>

                <button id="colorButton" style="
                    background: #333d52;
                    color: white;
                    border: none;
                    padding: 12px 20px;
                    border-radius: 8px;
                    cursor: pointer;
                    margin-left: 8px;
                ">
                    Сменить цвет
                </button>
            </div>

            <p id="counter">Нажатий: 0</p>
            <p style="color: #8995aa;">
                RescandellOS Interactive Test
            </p>
        </div>
    `;

    let clicks = 0;

    root.querySelector("#testButton").onclick = () => {
        clicks++;

        root.querySelector("#status").textContent =
            "Статус: JavaScript работает!";

        root.querySelector("#counter").textContent =
            "Нажатий: " + clicks;
    };

    root.querySelector("#colorButton").onclick = () => {
        const panel = root.firstElementChild;

        panel.style.background =
            panel.style.background === "rgb(30, 45, 65)"
                ? "#10131d"
                : "#1e2d41";
    };
}
