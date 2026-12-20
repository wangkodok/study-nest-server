"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassValidatorException = void 0;
const common_1 = require("@nestjs/common");
class ClassValidatorException extends common_1.BadRequestException {
    constructor(validationErrors) {
        super();
        this.validationErrors = validationErrors;
        this.formatedErrors = validationErrors.map((error) => ({
            property: error.property,
            errors: error.constraints,
        }));
    }
    getResponse() {
        console.log(this.formatedErrors);
        const messages = this.formatedErrors.reduce((acc, { property, errors }) => {
            Object.entries(errors).forEach(([errorType, errorMessage]) => {
                if (errorType === "isCustomUrl")
                    acc.push(errorMessage);
                else if (errorType === "isNonEmptyString")
                    acc.push(errorMessage);
                else {
                    acc.push(`${property}는 요청에 포함되지 않아야 합니다.`);
                }
            });
            return acc;
        }, []);
        return {
            statusCode: 400,
            message: messages.join(", "),
            error: "Bad Request",
        };
    }
}
exports.ClassValidatorException = ClassValidatorException;
//# sourceMappingURL=class-validator-exeption.js.map