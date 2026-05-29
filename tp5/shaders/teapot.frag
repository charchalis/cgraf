#ifdef GL_ES
precision highp float;
#endif

varying vec4 vPosition;

void main() {
    // A cor é amarela se y for maior que 0.5 (conforme as instruções,
    // que pode ser estritamente referindo-se a vPosition.y ou ao 
    // espaço normalizado se estivermos mapeando para a janela).
    // Para dividir a janela exatamente ao meio, costuma-se usar y > 0.0 ou 
    // (vPosition.y / vPosition.w + 1.0) / 2.0 > 0.5.
    // Aplicando a condição literal do guião:
    
    if (vPosition.y > 0.5) {
        gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0); // Amarelo
    } else {
        gl_FragColor = vec4(0.0, 0.0, 1.0, 1.0); // Azul
    }
}