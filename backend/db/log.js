// const mongoose = require('mongoose');
// const logSchema = new mongoose.Schema({
//     ticketId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'attendants',
//         required: true
//     },
//     action: {
//         type: String,
//         required: true
//     },
//     oldValue: {
//         type: mongoose.Schema.Types.Mixed,
//         required: true
//     },
//     newValue: {
//         type: mongoose.Schema.Types.Mixed,
//          required: true
//     },
//     actionBy: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'attendants',
//          required: true
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now
//     }
// });

// const Log = mongoose.model("logs", logSchema);
// module.exports = Log;