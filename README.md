# DrivaBot 3D

3D models of the robot, made with [replicad](https://replicad.xyz) (the OpenCascade CAD kernel in JavaScript):
sketches extruded or revolved, parts built on the hardware they hold. Units are millimeters.

**View them in 3D, with the hardware they hold, and measure them, at [3d.drivabot.com](https://3d.drivabot.com).**

- `parts/`: printed parts. Ready to print STL in `stl/`.
- `hardware/`: bought parts (electronics, servos, fasteners), modeled to design and render around them.
- `assemblies/`: parts and hardware put together.

## Models

<!-- models:start -->
### Printed parts

| Preview | Model | STL |
|---|---|---|
| <img src="images/parts/body/body-floor.png" width="240"> | [body/body-floor](parts/body/body-floor.js) | [body/body-floor.stl](stl/body-floor.stl) |
| <img src="images/parts/body/body-floor-guard.png" width="240"> | [body/body-floor-guard](parts/body/body-floor-guard.js) | [body/body-floor-guard.stl](stl/body-floor-guard.stl) |
| <img src="images/parts/body/body-lid.png" width="240"> | [body/body-lid](parts/body/body-lid.js) | [body/body-lid.stl](stl/body-lid.stl) |
| <img src="images/parts/body/body-lid-cap.png" width="240"> | [body/body-lid-cap](parts/body/body-lid-cap.js) | [body/body-lid-cap.stl](stl/body-lid-cap.stl) |
| <img src="images/parts/body/body-zero-adapter.png" width="240"> | [body/body-zero-adapter](parts/body/body-zero-adapter.js) | [body/body-zero-adapter.stl](stl/body-zero-adapter.stl) |
| <img src="images/parts/body/motor-mount.png" width="240"> | [body/motor-mount](parts/body/motor-mount.js) | [body/motor-mount.stl](stl/motor-mount.stl) |
| <img src="images/parts/camera/camera-head.png" width="240"> | [camera/camera-head](parts/camera/camera-head.js) | [camera/camera-head.stl](stl/camera-head.stl) |
| <img src="images/parts/camera/camera-neck.png" width="240"> | [camera/camera-neck](parts/camera/camera-neck.js) | [camera/camera-neck.stl](stl/camera-neck.stl) |
| <img src="images/parts/grab/grab-head.png" width="240"> | [grab/grab-head](parts/grab/grab-head.js) | [grab/grab-head.stl](stl/grab-head.stl) |
| <img src="images/parts/grab/grab-jaws.png" width="240"> | [grab/grab-jaws](parts/grab/grab-jaws.js) | [grab/grab-jaws.stl](stl/grab-jaws.stl) |
| <img src="images/parts/grab/grab-neck.png" width="240"> | [grab/grab-neck](parts/grab/grab-neck.js) | [grab/grab-neck.stl](stl/grab-neck.stl) |
| <img src="images/parts/panel/body-panel-back.png" width="240"> | [panel/body-panel-back](parts/panel/body-panel-back.js) | [panel/body-panel-back.stl](stl/body-panel-back.stl) |
| <img src="images/parts/panel/body-panel-back-zero.png" width="240"> | [panel/body-panel-back-zero](parts/panel/body-panel-back-zero.js) | [panel/body-panel-back-zero.stl](stl/body-panel-back-zero.stl) |
| <img src="images/parts/panel/body-panel-front.png" width="240"> | [panel/body-panel-front](parts/panel/body-panel-front.js) | [panel/body-panel-front.stl](stl/body-panel-front.stl) |
| <img src="images/parts/panel/body-panel-front-zero.png" width="240"> | [panel/body-panel-front-zero](parts/panel/body-panel-front-zero.js) | [panel/body-panel-front-zero.stl](stl/body-panel-front-zero.stl) |
| <img src="images/parts/panel/body-panel-left.png" width="240"> | [panel/body-panel-left](parts/panel/body-panel-left.js) | [panel/body-panel-left.stl](stl/body-panel-left.stl) |
| <img src="images/parts/panel/body-panel-left-zero.png" width="240"> | [panel/body-panel-left-zero](parts/panel/body-panel-left-zero.js) | [panel/body-panel-left-zero.stl](stl/body-panel-left-zero.stl) |
| <img src="images/parts/panel/body-panel-right.png" width="240"> | [panel/body-panel-right](parts/panel/body-panel-right.js) | [panel/body-panel-right.stl](stl/body-panel-right.stl) |

### Assemblies

| Preview | Model |
|---|---|
| <img src="images/assemblies/compact/modules/floor.png" width="240"> | [compact/modules/floor](assemblies/compact/modules/floor.js) |
| <img src="images/assemblies/compact/modules/grab.png" width="240"> | [compact/modules/grab](assemblies/compact/modules/grab.js) |
| <img src="images/assemblies/compact/robot.png" width="240"> | [compact/robot](assemblies/compact/robot.js) |
| <img src="images/assemblies/compact/steps/camera.png" width="240"> | [compact/steps/camera](assemblies/compact/steps/camera.js) |
| <img src="images/assemblies/compact/steps/head.png" width="240"> | [compact/steps/head](assemblies/compact/steps/head.js) |
| <img src="images/assemblies/compact/steps/lid.png" width="240"> | [compact/steps/lid](assemblies/compact/steps/lid.js) |
| <img src="images/assemblies/compact/steps/motor.png" width="240"> | [compact/steps/motor](assemblies/compact/steps/motor.js) |
| <img src="images/assemblies/compact/steps/mounts.png" width="240"> | [compact/steps/mounts](assemblies/compact/steps/mounts.js) |
| <img src="images/assemblies/compact/steps/stack.png" width="240"> | [compact/steps/stack](assemblies/compact/steps/stack.js) |
| <img src="images/assemblies/compact/steps/standoffs.png" width="240"> | [compact/steps/standoffs](assemblies/compact/steps/standoffs.js) |
| <img src="images/assemblies/compact/steps/tilt.png" width="240"> | [compact/steps/tilt](assemblies/compact/steps/tilt.js) |
| <img src="images/assemblies/compact/steps/ups.png" width="240"> | [compact/steps/ups](assemblies/compact/steps/ups.js) |

### Hardware

| Preview | Model |
|---|---|
| <img src="images/hardware/audio/buzzer.png" width="240"> | [audio/buzzer](hardware/audio/buzzer.js) |
| <img src="images/hardware/audio/usb-microphone.png" width="240"> | [audio/usb-microphone](hardware/audio/usb-microphone.js) |
| <img src="images/hardware/camera/camera-ir-175.png" width="240"> | [camera/camera-ir-175](hardware/camera/camera-ir-175.js) |
| <img src="images/hardware/cell-18650.png" width="240"> | [cell-18650](hardware/cell-18650.js) |
| <img src="images/hardware/fasteners.png" width="240"> | [fasteners](hardware/fasteners.js) |
| <img src="images/hardware/motor/l298n-mini.png" width="240"> | [motor/l298n-mini](hardware/motor/l298n-mini.js) |
| <img src="images/hardware/motor/n20-motor.png" width="240"> | [motor/n20-motor](hardware/motor/n20-motor.js) |
| <img src="images/hardware/pi/rpi-3a-plus.png" width="240"> | [pi/rpi-3a-plus](hardware/pi/rpi-3a-plus.js) |
| <img src="images/hardware/pi/rpi-3b-plus.png" width="240"> | [pi/rpi-3b-plus](hardware/pi/rpi-3b-plus.js) |
| <img src="images/hardware/pi/rpi-zero-2w.png" width="240"> | [pi/rpi-zero-2w](hardware/pi/rpi-zero-2w.js) |
| <img src="images/hardware/power/ups-2s.png" width="240"> | [power/ups-2s](hardware/power/ups-2s.js) |
| <img src="images/hardware/servo/servo-sg90.png" width="240"> | [servo/servo-sg90](hardware/servo/servo-sg90.js) |
| <img src="images/hardware/servo/servo-sg90-horns.png" width="240"> | [servo/servo-sg90-horns](hardware/servo/servo-sg90-horns.js) |
| <img src="images/hardware/terminal-block.png" width="240"> | [terminal-block](hardware/terminal-block.js) |
| <img src="images/hardware/wheel/mecanum-50.png" width="240"> | [wheel/mecanum-50](hardware/wheel/mecanum-50.js) |
| <img src="images/hardware/wheel/wheel-28.png" width="240"> | [wheel/wheel-28](hardware/wheel/wheel-28.js) |
<!-- models:end -->

## Build

```sh
pnpm install
pnpm build          # every model -> public/models/ (GLB), images/, stl/ and the tables above
pnpm build camera-ir-175   # a single model
porlocal run viewer # (pnpm dev without porlocal) live viewer, its URL in the output, reloads on every code change; M: measure (snaps to hole centers), I: inspect (copies a line naming the clicked point), left button held + W A S D Q E: move, the drag then looks around from the camera (the wheel moves at the same pace), H: held hardware see-through, X: x-ray, D: dimensions, T: through the part; Display: the options (choices, parts, exploded) and the printed parts' colors; the address holds it all (options, colors, display, joints, camera) to share a view
pnpm build:site     # the viewer site (reads public/models/), then: pnpm start
```

## Contributing

Pull requests on the models are not accepted for now. Ideas, bugs and requests are welcome as issues; you're free
to fork and adapt the models under CC BY 4.0.

## License

The designs (`parts/`, `assemblies/`, `hardware/`, `lib/`, the STL files, images and models) are under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): copy, modify, print and sell them, crediting "DrivaBot,
drivabot.com". The viewer and the build tooling are under MIT. The DrivaBot name is not covered: see [LICENSE](LICENSE).
