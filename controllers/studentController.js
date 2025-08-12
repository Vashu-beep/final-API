import Student from "../models/Student.js";

export const handleStudent = async (req, res) => {
    const { action, id } = req.params;

    try {
        switch (action) {
            case "create":
                const newStudent = new Student(req.body);
                await newStudent.save();
                return res.status(201).json({ message: "Student created", data: newStudent });

            case "read":
                if (id) {
                    const student = await Student.findById(id);
                    if (!student) return res.status(404).json({ message: "Student not found" });
                    return res.json(student);
                }
                const students = await Student.find();
                return res.json(students);

            case "update":
                if (!id) return res.status(400).json({ message: "Student ID required" });
                const updatedStudent = await Student.findByIdAndUpdate(id, req.body, { new: true });
                if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
                return res.json({ message: "Student updated", data: updatedStudent });

            case "delete":
                if (!id) return res.status(400).json({ message: "Student ID required" });
                const deletedStudent = await Student.findByIdAndDelete(id);
                if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
                return res.json({ message: "Student deleted" });

            default:
                return res.status(400).json({ message: "Invalid action" });
        }
    } catch (err) {
        if (err.code === 11000) {
    return res.status(400).json({ message: "Email already exists" });
        }
    res.status(500).json({ message: err.message });
}

 };





