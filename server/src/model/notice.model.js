const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    details: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['General', 'Academics', 'Fees', 'Examinations', 'Events', 'Admissions'],
        default: 'General'
    },
    important: {
        type: Boolean,
        default: false
    },
    attachmentUrl: String,
    attachmentName: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Notice = mongoose.model('Notice', noticeSchema);

module.exports = { Notice };
