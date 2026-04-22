import multer, { memoryStorage } from 'multer';

const fileType = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/jpg',
];

export const upload = multer({
  storage: memoryStorage(),
  fileFilter: function (req, file, cb) {
    if (fileType.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed!'), false);
    }
  },
});
