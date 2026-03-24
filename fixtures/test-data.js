const path = require('path');

export const testData = {
  video: {
    valid: path.resolve(__dirname, '../fixtures/videos/video_3hours.mp4'),
    mini: path.resolve(__dirname, '../fixtures/videos/video_7mb.mp4'),
  },
  user: {
    valid: {email : 'dindamaylan@gmail.com', password : 'G2LJGjAdq!Y48Ef'},
    invalid: {email : 'dindamaylan@gmail.com', password : 'G2LJGjAdq!wrong'},
  }
};