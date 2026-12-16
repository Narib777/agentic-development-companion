struct ApiError: Decodable {
    let error: ErrorBody

    struct ErrorBody: Decodable {
        let code: String
        let message: String
        let correlationId: String
        let details: [String: AnyCodable]?
    }
}
