import ApiResponse from "./ApiResponse";

const controllerHandler = (handler, { successMessage } = {}) => {
    return async (req, res, next) => {
        try {
            const result = await handler(req, res, next);

            if (res.headersSent) {
                return;
            }

            if (result instanceof ApiResponse) {
                res.status(200).json(result.toJSON());
                return;
            }

            if (result !== undefined) {
                res
                    .status(200)
                    .json(ApiResponse.success(result, successMessage).toJSON());
            }
        } catch (error) {
            console.error("Controller execution error:", error);
            if (!res.headersSent) {
                res.status(500).json(ApiResponse.error().toJSON());
            }
        }
    };
};

export default controllerHandler;