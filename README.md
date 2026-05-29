# CG 2025/2026 - Final Project

**Class section:** LEIC - CGRA

**Group T03G07**

| Name | Student Number | Email |
| --- | --- | --- |
| Miguel Charchalis | 201506074 | 201506074@fe.up.pt |
| Martim Ferreira | 202208429 | up202208429@up.pt |
| Miguel Oliveira | 202208340 | up202208340@up.pt |

## Brief description
This project consists in a rural interactive farm scene with a wagon and horse, a barn and bale delivery area, procedural terrain and pathway, scattered rocks/trees, a sky dome with animated clouds, and a simple gameplay loop (health, score, pickup/drop bales).

## How to run
This is a WebCGF project that uses ES modules, so it must be served from a local web server.

1. From the repository root, open the project with the Live Server extension (default port 5501).
2. Open `http://localhost:5501/project/` in a browser.

## Keyboard controls
| Key | Action |
| --- | --- |
| W | Accelerate the wagon |
| S | Brake / slow down |
| A | Steer left |
| D | Steer right |
| P | Pick up a hay bale (nearby) |
| L | Drop a hay bale (inside the bale area) |

Additional toggles are available in the GUI (sun, clouds, grass, trees, barn, wagon, horse, etc.).

## Implemented features
- Terrain with pathway and scatter distribution (rocks, flowers, and trees)
- Barn, bale area, wagon, and horse rendering
- Interactive wagon movement and bale pickup/drop loop with HP and score
- Sky dome with animated cloud billboards
- Custom shaders for sky/grass (see project/shaders)

## Screenshots (required 5)
- ![Environment 1](project/screenshots/cg-t03-g07-environment-1.png)
- ![Environment 2](project/screenshots/cg-t03-g07-environment-2.png)
- ![Flora 1](project/screenshots/cg-t03-g07-flora-1.png)
- ![Interaction 1](project/screenshots/cg-t03-g07-interaction-1.png)
- ![Terrain 1](project/screenshots/cg-t03-g07-terrain-1.png)

## AI usage declaration
- AI was used to generate the OBJ geometry for a realistic horse 3D figure.
- AI was used to help implement the clouds rotation cycle to avoid memory issues.

## Known issues or limitations
- Clouds are static, with no movement implemented.
