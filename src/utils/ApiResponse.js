class ApiResponse {
    constructor({ EC, EM, DT }) {
        this.EC = EC;
        this.EM = EM;
        this.DT = DT;
    }

    static success(data = "", message = "Success", code = 0) {
        return new ApiResponse({ EC: code, EM: message, DT: data });
    }

    static error(message = "Error from server...", code = -1, data = "") {
        return new ApiResponse({ EC: code, EM: message, DT: data });
    }

    static fromService(serviceResponse = {}, fallbackMessage = "Success") {
        const { EC = 0, EM, DT = "" } = serviceResponse;
        const message = EM || fallbackMessage;
        return new ApiResponse({ EC, EM: message, DT });
    }

    toJSON() {
        return {
            EC: this.EC,
            EM: this.EM,
            DT: this.DT,
        };
    }
}

export default ApiResponse;