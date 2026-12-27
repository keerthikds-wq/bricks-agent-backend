/** "This can't be drawn", with a reason a builder can act on. `code` is for the app and the tests. */
class Refused extends Error {
    constructor(code, message, more = {}) { super(message); this.name = "Refused"; this.code = code; this.status = 422; Object.assign(this, more); }
}
module.exports = { Refused };
