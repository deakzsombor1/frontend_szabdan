class StudentRepository
{
    // DI = Dependency Injection

    constructor(dbParam)
    {
        this.Student = dbParam.Student;
    }
    
    async getStudents()
    {
        return await this.Student.findAll();
    }

    async createStudent(studentData)
    {
        return await this.Student.create(studentData);
    }

    async updateStudent(studentID, studentName)
    {
        console.log()

        return await this.Student.update
        (
            {
                name: studentName
            },

            {
                where:
                {
                    ID: studentID,
                }
            }
        )
    }
}

module.exports = StudentRepository;