"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsNonEmptyString = IsNonEmptyString;
exports.IsCustomUrl = IsCustomUrl;
const class_validator_1 = require("class-validator");
const validator = require("validator");
function IsNonEmptyString(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: "isNonEmptyString",
            target: object.constructor,
            propertyName,
            options: {
                message: `${propertyName}는 비어있지 않은 문자열이어야 합니다`,
                ...validationOptions,
            },
            validator: {
                validate(value, args) {
                    return typeof value === "string" && value.trim().length > 0;
                },
            },
        });
    };
}
function IsCustomUrl(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: "isCustomUrl",
            target: object.constructor,
            propertyName,
            options: {
                message: `${propertyName}는 URL 형태의 문자열이어야 합니다.`,
                ...validationOptions,
            },
            validator: {
                validate(value, args) {
                    return typeof value === "string" && validator.isURL(value);
                },
            },
        });
    };
}
//# sourceMappingURL=validate-decorators.js.map