module.exports = {
  async up(db) {
    await db.collection("users").createIndex({ phone: 1 }, { unique: true });
    await db.collection("products").createIndex({ category: 1 });
    await db.collection("contentitems").createIndex({ subject: 1 });
    await db.collection("contentitems").createIndex({ chapter: 1 });
    await db.collection("liveclasses").createIndex({ startTime: 1 });
    await db.collection("tests").createIndex({ category: 1 });
    await db.collection("questions").createIndex({ testId: 1 });
    await db.collection("purchases").createIndex({ userId: 1 });
    await db.collection("coupons").createIndex({ type: 1 });
  },

  async down(db) {
    await db.collection("users").dropIndex("phone_1");
    await db.collection("products").dropIndex("category_1");
    await db.collection("contentitems").dropIndex("subject_1");
    await db.collection("contentitems").dropIndex("chapter_1");
    await db.collection("liveclasses").dropIndex("startTime_1");
    await db.collection("tests").dropIndex("category_1");
    await db.collection("questions").dropIndex("testId_1");
    await db.collection("purchases").dropIndex("userId_1");
    await db.collection("coupons").dropIndex("type_1");
  },
};
