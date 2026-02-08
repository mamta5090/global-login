import React from 'react'
import SmokeyCursor from "@/components/lightswind/smokey-cursor";

const Smokeycursor = () => {
    const settings = {
    simResolution: 128,
    dyeResolution: 1024,
    densityDissipation: 3.5,
    velocityDissipation: 2,
    pressure: 0.1,
    pressureIterations: 20,
    curl: 3,
    splatRadius: 0.2,
    splatForce: 6000,
    shading: true,
    colorUpdateSpeed: 10,
    backColor: { r: 0.5, g: 0, b: 0 },
    transparent: true,
    isActive: true,
  };

  return (
    <div className="rounded-lg overflow-hidden border">
       <SmokeyCursor
                  SIM_RESOLUTION={settings.simResolution}
                  DYE_RESOLUTION={settings.dyeResolution}
                  DENSITY_DISSIPATION={settings.densityDissipation}
                  VELOCITY_DISSIPATION={settings.velocityDissipation}
                  PRESSURE={settings.pressure}
                  PRESSURE_ITERATIONS={settings.pressureIterations}
                  CURL={settings.curl}
                  SPLAT_RADIUS={settings.splatRadius}
                  SPLAT_FORCE={settings.splatForce}
                  SHADING={settings.shading}
                  COLOR_UPDATE_SPEED={settings.colorUpdateSpeed}
                  BACK_COLOR={settings.backColor}
                  TRANSPARENT={settings.transparent}
                />
    </div>
  )
}

export default Smokeycursor