import Course from "../models/Course.js";

// CREATE COURSE
export const createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      ...req.body,
      user: req.user._id,
    });

    req.log.info(`Course created: ${course.title}`);

    res.status(201).json({
      success: true,
      message: "Course Created Successfully",
      course,
    });
  } catch (error) {
    req.log.error(error.message);

    throw new Error(error.message);
  }
};

// GET ALL COURSES
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();

    res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    req.log.error(error.message);

    throw new Error(error.message);
  }
};

// GET SINGLE COURSE
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404);

      throw new Error("Course not found");
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    req.log.error(error.message);

    throw new Error(error.message);
  }
};

// UPDATE COURSE
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404);

      throw new Error("Course not found");
    }

    course.title = req.body.title || course.title;

    course.description = req.body.description || course.description;

    course.price = req.body.price || course.price;

    course.duration = req.body.duration || course.duration;

    course.category = req.body.category || course.category;

    course.instructorName = req.body.instructorName || course.instructorName;

    course.courseImage = req.body.courseImage || course.courseImage;

    const updatedCourse = await course.save();

    req.log.info(`Course updated: ${updatedCourse.title}`);

    res.status(200).json({
      success: true,
      message: "Course Updated Successfully",
      updatedCourse,
    });
  } catch (error) {
    req.log.error(error.message);

    throw new Error(error.message);
  }
};

// DELETE COURSE
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404);

      throw new Error("Course not found");
    }

    await course.deleteOne();

    req.log.info(`Course deleted: ${course.title}`);

    res.status(200).json({
      success: true,
      message: "Course Deleted Successfully",
    });
  } catch (error) {
    req.log.error(error.message);

    throw new Error(error.message);
  }
};
