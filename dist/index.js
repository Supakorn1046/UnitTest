"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const merge_1 = require("./merge");
// ตัวอย่างการใช้งาน
const collection1 = [1, 3, 5, 7];
const collection2 = [2, 4, 6, 8];
const collection3 = [9, 6, 5, 3, 1]; // เรียงจากมากไปน้อย
console.log('collection1:', collection1);
console.log('collection2:', collection2);
console.log('collection3:', collection3);
const merged = (0, merge_1.merge)(collection1, collection2, collection3);
console.log('Result after merging:', merged);
//# sourceMappingURL=index.js.map