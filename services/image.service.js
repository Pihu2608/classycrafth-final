exports.formatImagePaths = (files) => {
  if (!files || files.length === 0) return [];
  return files.map((file) => file.path.replace(/\\/g, "/"));
};
