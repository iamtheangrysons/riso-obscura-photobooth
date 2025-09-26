precision mediump float;

// grab texcoords from the vertex shader
varying vec2 vTexCoord;

// our texture coming from p5
uniform sampler2D tex0;
uniform float mouseX;

uniform float color1Threshold;
uniform float color2Threshold;
uniform float color3Threshold;
uniform vec3 color1;
uniform vec3 color2;
uniform vec3 color3;

// this is a common glsl function of unknown origin to convert rgb colors to luminance
// it performs a dot product of the input color against some known values that account for our eyes perception of brighness
// i pulled this one from here https://github.com/hughsk/glsl-luma/blob/master/index.glsl
float luma(vec3 color) {
  return dot(color, vec3(0.299, 0.587, 0.114));
}

void main() {

  const float width = 200.0;
  const float height = 200.0;

  vec2 uv = vTexCoord;
  // the texture is loaded upside down and backwards by default so lets flip it
  uv = 1.0 - uv;

  uv.x = floor(uv.x * width) / width;
  uv.y = floor(uv.y * height) / height;

  // get the webcam as a vec4 using texture2D
  vec4 tex = texture2D(tex0, uv);

  float brightness = (0.299 * tex.r + 0.587 * tex.g + 0.114 * tex.b) * 255.0;

  if(brightness < color1Threshold) {
    gl_FragColor = vec4(color1, 1.0);
  } else if(brightness < color2Threshold) {
    gl_FragColor = vec4(color2, 1.0);
  } else {
    gl_FragColor = vec4(color3, 1.0);
  }

}