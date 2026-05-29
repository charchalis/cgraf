# CG 2025/2026

## Group T03G07

## TP 3 Notes

- In Exercise 1, building on the shapes developed in TP1 and TP2, we defined all the necessary normals to ensure that the computed lighting accurately reflected both the angle of light incidence and the viewing angle. To achieve this, we created a material with a wood-like tone, characterized by a low specular component.

![Screenshot 1](screenshots/cg-t03g07-tp3-1.png)

- Also in Exercise 1, we applied different materials with a high specular component to the tangram pieces, exploring how varying surface properties affect light interaction and reflection.

![Screenshot 2](screenshots/cg-t03g07-tp3-2.png)

- In Exercise 2, we built a parametric prism with configurable side count and complexity. The main challenge was designing an efficient algorithm to generate the vertices, construct the triangle mesh, and correctly normalize the normals at each vertex. The chosen shading approach produced results similar to Constant Shading, since all normals within a given face were identical.

![Screenshot 3](screenshots/cg-t03g07-tp3-3.png)

- In Exercise 3, the normals were oriented perpendicular to each edge, which reduced the total number of vertices and normals required. As expected, lighting transitions across edges became noticeably smoother, giving the prism's surface a rounded, softened appearance — much like the result of a subdivision or smoothing pass.

![Screenshot 4](screenshots/cg-t03g07-tp3-4.png)