function renderInterface(root) {
  if (!root) return;

  root.innerHTML = `
    <main class="rescandellos-empty">
      <div class="rescandellos-empty-mark">R</div>
      <h1>Пока версий RescandellOS нет</h1>
      <p>Новые интерфейсы появятся здесь после публикации первой версии.</p>
    </main>
  `;

  const style = document.createElement("style");

  style.textContent = `
    .rescandellos-empty {
      min-height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 32px;
      text-align: center;
      color: #e9e8ef;
      background: #080a10;
      font-family: Segoe UI, Arial, sans-serif;
    }

    .rescandellos-empty-mark {
      width: 58px;
      height: 58px;
      display: grid;
      place-items: center;
      margin-bottom: 20px;
      border: 1px solid #454354;
      border-radius: 15px;
      color: #c9c5dc;
      font-size: 30px;
      font-weight: 700;
      background: linear-gradient(145deg, #191824, #0d0d14);
    }

    .rescandellos-empty h1 {
      margin: 0 0 10px;
      font-size: 21px;
      font-weight: 600;
    }

    .rescandellos-empty p {
      max-width: 420px;
      margin: 0;
      color: #9b98a8;
      font-size: 14px;
      line-height: 1.65;
    }
  `;

  root.appendChild(style);
}
