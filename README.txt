NNANE & SONS ENTERPRISE LIMITED - WEBSITE

EDIT: assets/config.js (WhatsApp number, CEO name, review database).

RENDER (Static Site): Root Directory = empty, Build Command = empty, Publish Directory = .

SHARED REVIEWS (optional): in Firebase, create a Realtime Database, paste its URL
in assets/config.js and use these rules:
{ "rules": { "reviews": { ".read": true, "$id": {
  ".write": "!data.exists() && newData.exists()",
  ".validate": "newData.hasChildren(['name','text','rating','date']) && newData.child('name').isString() && newData.child('name').val().length <= 50 && newData.child('text').isString() && newData.child('text').val().length <= 600 && newData.child('rating').isNumber() && newData.child('rating').val() >= 1 && newData.child('rating').val() <= 5"
}}}}
Anyone can post a review with these rules; delete unwanted ones in the Firebase console.
