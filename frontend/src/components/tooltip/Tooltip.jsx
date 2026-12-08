import React, { useState } from "react";
import styles from "./tooltip.module.css";
function Tooltip() {
  const [tip, setTooltip] = useState(null);

  const data = Array.from({ length: 20 }, (_, idx) => ({
    id: idx,
    content: `Description for tooltip number ${idx + 1}`,
    tooltipNumber: `Tooltip ${idx + 1}`,
  }));

  function hey(id) {    
    setTooltip(id);
  }

  return (
    <>
      <h1 style={{ marginLeft: "45%" }}>TOOL-TIP</h1>
      <div className={styles.tooltipContainer}>
        {data.map((tooltip) => (
          <div key={tooltip.id} className={styles.tooltip}>
            <p> {tooltip.tooltipNumber} </p>
            <span
              style={{ height: "20px", cursor:"pointer" }}
              onMouseEnter={() => hey(tooltip.id)}
                  onMouseLeave={() => setTooltip(null)}
            >
              {" "}
              ⓘ{" "}
            </span>

            {tooltip.id === tip ? <p className={styles.tip}> {tooltip.content} </p> : ""}
          </div>
        ))}
      </div>
    </>
  );
}

export default Tooltip;
