declare const _default: (() => {
    type: string;
    host: string;
    port: string | number;
    username: string;
    password: string;
    database: string;
    entities: (typeof import("../typeorm").Student | typeof import("../typeorm").Exam | typeof import("../typeorm").Lesson | typeof import("../typeorm").ExamResult | typeof import("../typeorm").Class | typeof import("../typeorm").Manager)[];
    synchronize: boolean;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    type: string;
    host: string;
    port: string | number;
    username: string;
    password: string;
    database: string;
    entities: (typeof import("../typeorm").Student | typeof import("../typeorm").Exam | typeof import("../typeorm").Lesson | typeof import("../typeorm").ExamResult | typeof import("../typeorm").Class | typeof import("../typeorm").Manager)[];
    synchronize: boolean;
}>;
export default _default;
