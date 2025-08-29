 

describe('Launches API', () => {
    describe('Test GET /launches', () => {
        it('should respond with 200 success', () => {
 
            expect(response.statusCode).toBe(200);
        });
    });

    describe('Test POST /launches', () => {
        it('should respond with 201 created', () => {
 
            expect(response.statusCode).toBe(201);
        });

        it('should return 400 if the request body is missing required properties', () => {

        });

        it('should return 400 if the request body is missing a valid date', () => {

        });
        
    });

    describe('Test DELETE /launches/:id', () => {
        it('should respond with 200 success', () => {

            expect(response.statusCode).toBe(200);
        });

        it('should return 404 if the launch does not exist', () => {

        });
    });
})