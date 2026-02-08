export default class Validator {
    validateUsername(username) {
        const re = /^(?!.*\d{4,})[A-Za-z](?:[A-Za-z0-9_-]*[A-Za-z])?$/;
        return re.test(username);
    }
}
