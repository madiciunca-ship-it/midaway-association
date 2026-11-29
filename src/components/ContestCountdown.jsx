import { useState, useEffect } from "react";

function ContestCountdown({
  lang = "ro",
  opensAt,
  closesAt,
  closedEarly = false,
}) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const start = new Date(opensAt).getTime();
  const end = new Date(closesAt).getTime();

  const isEn = lang === "en";
  const isClosed = closedEarly || now >= end;
  const isUpcoming = now < start;

  if (isClosed) {
    return (
      <div className="condei-countdown countdown-closed">
        <strong>
          {isEn
            ? "Submissions are closed"
            : "Înscrierile s-au încheiat"}
        </strong>

        <p>
          {closedEarly
            ? isEn
              ? "The maximum number of eligible submissions has been reached."
              : "Numărul maxim de lucrări eligibile a fost atins."
            : isEn
              ? "Thank you for participating!"
              : "Vă mulțumim pentru participare!"}
        </p>
      </div>
    );
  }

  const target = isUpcoming ? start : end;

  const seconds = Math.max(
    0,
    Math.ceil((target - now) / 1000)
  );

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const units = [
    { value: days, label: isEn ? "Days" : "Zile" },
    { value: hours, label: isEn ? "Hours" : "Ore" },
    { value: minutes, label: isEn ? "Minutes" : "Minute" },
    { value: secs, label: isEn ? "Seconds" : "Secunde" },
  ];

  return (
    <div className="condei-countdown">
      <p className="countdown-title">
        {isUpcoming
          ? isEn
            ? "Submissions open in"
            : "Înscrierile se deschid în"
          : isEn
            ? "Time left to enter"
            : "Timp rămas pentru înscriere"}
      </p>

      <div className="countdown-grid" role="timer">
        {units.map((unit) => (
          <div className="countdown-unit" key={unit.label}>
            <strong>
              {String(unit.value).padStart(2, "0")}
            </strong>

            <span>{unit.label}</span>
          </div>
        ))}
      </div>

      <span className="countdown-timezone">
        {isEn ? "Romanian time" : "Ora României"}
      </span>
    </div>
  );
}

export default ContestCountdown;