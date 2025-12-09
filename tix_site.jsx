<!-- Simple static HTML version of TIX site -->
<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TIX — Thermo Insulation Exterior</title>
  <style>
    body { margin:0; font-family:Arial, sans-serif; background:#f5f5f5; color:#222; }
    header { background:#fff; padding:16px; display:flex; align-items:center; gap:12px; box-shadow:0 2px 6px rgba(0,0,0,0.1); }
    header h1 { color:#0B66B2; font-size:24px; margin:0; }
    .hero { padding:40px; background:linear-gradient(to right, rgba(249,115,22,0.2), rgba(37,99,235,0.2)); }
    .hero h2 { font-size:32px; color:#0B66B2; margin-bottom:12px; }
    .container { padding:40px; }
    .products { display:grid; grid-template-columns:1fr; gap:20px; }
    @media (min-width:768px) { .products { grid-template-columns:repeat(3,1fr); } }
    .card { background:#fff; padding:20px; border-radius:12px; border-left:4px solid #F97316; box-shadow:0 2px 6px rgba(0,0,0,0.1); }
    .card.blue { border-left-color:#2563EB; }
    footer { text-align:center; padding:20px; background:#fff; margin-top:40px; color:#777; box-shadow:0 -2px 6px rgba(0,0,0,0.1); }
  </style>
</head>
<body>
  <header>
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="8" fill="#0B66B2" />
      <path d="M10 34 L24 14 L38 34 Z" fill="#F97316" />
      <text x="24" y="36" font-family="Arial" font-size="10" fill="white" text-anchor="middle">TIX</text>
    </svg>
    <h1>TIX — Thermo Insulation Exterior</h1>
  </header>

  <section class="hero">
    <h2>ფასადის თბოიზოლაციის თანამედროვე გადაწყვეტილებები</h2>
    <p>
      მაღალი ხარისხის ფასადის პენოპლასტის ფილები და დეკორატიული კარნიზები.
      ენერგოეფექტური, გამძლე და თანამედროვე ფასადებისთვის.
    </p>
  </section>

  <section class="container">
    <h2 style="color:#0B66B2; margin-bottom:20px;">ჩვენი პროდუქცია</h2>
    <div class="products">
      <div class="card">
        <h3 style="color:#0B66B2;">ფასადის პენოპლასტის ფილები</h3>
        <p>მაღალი თბოიზოლაცია, მსუბუქი მასალა, სხვადასხვა სისქით და სიმჭიდროვით.</p>
      </div>

      <div class="card blue">
        <h3 style="color:#0B66B2;">დეკორატიული კარნიზები</h3>
        <p>გამძლე, წყალგამძლე და UV-სტაბილური გარე დეკორი.</p>
      </div>

      <div class="card">
        <h3 style="color:#0B66B2;">მომავალი პროდუქტები</h3>
        <p>სხვა სამშენებლო მასალები და აქსესუარები მალე დაემატება.</p>
      </div>
    </div>
  </section>

  <section class="container" style="background:#f0f0f0; border-radius:12px;">
    <h2 style="color:#0B66B2; margin-bottom:10px; text-align:center;">კონტაქტი</h2>
    <p style="text-align:center;">558 28 50 50 • 558 33 33 18</p>
    <p style="text-align:center;">Email: info@tix.ge</p>
    <p style="text-align:center;">თბილისი</p>
  </section>

  <footer>
    © 2025 TIX — Thermo Insulation Exterior
  </footer>
</body>
</html>
