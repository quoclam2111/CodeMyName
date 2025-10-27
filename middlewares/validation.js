// ✅ Middleware kiểm tra dữ liệu đầu vào của Todo
exports.validateTodo = (req, res, next) => {
  const { task, dueDate, description, status } = req.body;

  // Kiểm tra 'task'
  if (!task || typeof task !== "string" || task.trim() === "") {
    return res.status(400).json({ message: "Trường 'task' là bắt buộc và phải là chuỗi." });
  }

  // Kiểm tra 'dueDate'
  if (!dueDate || typeof dueDate !== "string" || dueDate.trim() === "") {
    return res.status(400).json({ message: "Trường 'dueDate' là bắt buộc và phải là chuỗi." });
  }

  // Kiểm tra 'status' (nếu có)
  if (status !== undefined && typeof status !== "boolean") {
    return res.status(400).json({ message: "Trường 'status' phải là boolean (true/false) nếu có." });
  }

  // Kiểm tra 'description' (nếu có)
  if (description && typeof description !== "string") {
    return res.status(400).json({ message: "Trường 'description' phải là chuỗi nếu có." });
  }

  next(); // ✅ Nếu mọi thứ OK thì cho request đi tiếp
};

// ✅ Middleware kiểm tra dữ liệu đầu vào của User
exports.validateUser = (req, res, next) => {
  const { name, phone, email } = req.body;

  // Kiểm tra 'name'
  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "Trường 'name' là bắt buộc và phải là chuỗi." });
  }

  // Kiểm tra 'email'
  if (!email || typeof email !== "string" || email.trim() === "") {
    return res.status(400).json({ message: "Trường 'email' là bắt buộc và phải là chuỗi." });
  }

  // Kiểm tra 'phone' (nếu có)
  if (phone && typeof phone !== "string") {
    return res.status(400).json({ message: "Trường 'phone' phải là chuỗi nếu có." });
  }

  next(); // ✅ Cho phép đi tiếp
};
