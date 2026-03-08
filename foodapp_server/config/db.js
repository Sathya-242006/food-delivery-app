import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://bsathyapriya33_db_user:foodapp@cluster0.bcasgcn.mongodb.net/?appName=Cluster0"
    )
    .then(() => console.log('DB Connected'));
};
  