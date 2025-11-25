import SchoolRepository from '../repositries/schoolRepository.js'
import UserService from './userService.js';
import { v4 as uuidv4 } from 'uuid'

class SchoolService {
  constructor() {
    this.schoolRepository = new SchoolRepository();
  }

  async create(schoolData) {
    let school = null;

    try {
      const {
        schoolName,
        city,
        state,
        country,
        schoolEmail,
        schoolContact,
        pincode,
        website,
        affiliatedTo,
        affiliationNo,
        totalStudents,
        teachersCount,
        nonTeachingStaffCount,
        classLevels,
        schoolMedium
      } = schoolData;

      // Enhanced validation using a validation function
      this.validateSchoolData(schoolData);

      // Check if school already exists with the same email
      const existingSchool = await this.schoolRepository.findByEmail(schoolEmail);
      if (existingSchool.success) {
        throw new Error("School with this email already exists");
      }

      // Check if school already exists with the same affiliation number (if provided)
      if (affiliationNo) {
        const existingSchoolWithAffiliation = await this.schoolRepository.findByAffiliationNo(affiliationNo);
        if (existingSchoolWithAffiliation.success) {
          throw new Error("School with this affiliation number already exists");
        }
      }

      // Create school
      const schoolResult = await this.schoolRepository.create({
        schoolName,
        city,
        state,
        country,
        email: schoolEmail,
        contact: schoolContact,
        pincode,
        website,
        affiliatedTo,
        affiliationNo,
        studentsCount: totalStudents || 0,
        teachersCount: teachersCount || 0,
        nonTeachingStaffCount: nonTeachingStaffCount || 0,
        classLevels: classLevels || [],
        schoolMedium: schoolMedium || "English"
      });

      school = schoolResult.data || schoolResult; // Handle different response formats

      // Create school admin user
      const userService = new UserService();
      const schoolAdminData = {
        ...schoolData,
        email: schoolData.adminEmail,
        role: 'school_admin',
        schoolId: school.id
      };

      const schoolAdmin = await userService.create(schoolAdminData);

      if (!schoolAdmin.success) {
        throw new Error(`Failed to create school admin: ${schoolAdmin.message}`);
      }

      return {
        success: true,
        message: "School created successfully",
        data: {
          school,
          adminUser: schoolAdmin.data
        }
      };
    } catch (error) {
      // Cleanup: Delete school if it was created but admin creation failed
      if (school && school.id) {
        try {
          await this.schoolRepository.delete({ id: school.id });
        } catch (deleteError) {
          console.error("Failed to cleanup school after error:", deleteError.message);
        }
      }

      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }  // Separate validation function for better organization and reusability
  validateSchoolData(schoolData) {
    const {
      schoolName,
      city,
      state,
      country,
      schoolEmail,
      schoolContact,
      pincode,
      totalStudents,
      teachersCount,
      nonTeachingStaffCount
    } = schoolData;

    // Required fields validation
    const requiredFields = { schoolName, city, state, country, schoolEmail };
    const missingFields = Object.entries(requiredFields)
      .filter(([key, value]) => !value)
      .map(([key]) => key);

    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(schoolEmail)) {
      throw new Error("Invalid email format");
    }

    // Contact number validation (if provided)
    if (schoolContact && !/^\d{10}$/.test(schoolContact)) {
      throw new Error("School contact must be a 10-digit number");
    }

    // Pincode validation (if provided)
    if (pincode && !/^\d{6}$/.test(pincode)) {
      throw new Error("Pincode must be a 6-digit number");
    }

    // Validate numeric fields
    const numericFields = [
      { name: 'totalStudents', value: totalStudents },
      { name: 'teachersCount', value: teachersCount },
      { name: 'nonTeachingStaffCount', value: nonTeachingStaffCount }
    ];

    for (const field of numericFields) {
      if (field.value && (isNaN(field.value) || field.value < 0)) {
        throw new Error(`${field.name.replace(/([A-Z])/g, ' $1').trim()} must be a positive number`);
      }
    }

    // Website URL validation (if provided)
    // if (website) {
    //   try {
    //     new URL(website);
    //   } catch (error) {
    //     throw new Error("Invalid website URL format");
    //   }
    // }
  } async getAll(filters = {}) {
    try {
      const schools = await this.schoolRepository.findAll(filters);

      return {
        success: true,
        message: "Schools retrieved successfully",
        data: schools,
        count: schools.length
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null,
        count: 0
      };
    }
  }

  async getById(schoolId) {
    try {
      if (!schoolId) {
        throw new Error("School ID is required");
      }

      const school = await this.schoolRepository.findById(schoolId);

      if (!school) {
        throw new Error("School not found");
      }

      return {
        success: true,
        message: "School retrieved successfully",
        data: school
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async update(schoolId, updateData) {
    try {
      if (!schoolId) {
        throw new Error("School ID is required");
      }

      // Check if school exists
      const existingSchool = await this.schoolRepository.findById(schoolId);
      if (!existingSchool) {
        throw new Error("School not found");
      }

      // If email is being updated, check for duplicates
      if (updateData.email && updateData.email !== existingSchool.email) {
        const schoolWithEmail = await this.schoolRepository.findByEmail(updateData.email);
        if (schoolWithEmail) {
          throw new Error("Another school with this email already exists");
        }
      }

      const updatedSchool = await this.schoolRepository.update(schoolId, updateData);

      return {
        success: true,
        message: "School updated successfully",
        data: updatedSchool
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async delete(schoolId) {
    try {
      if (!schoolId) {
        throw new Error("School ID is required");
      }

      // Check if school exists
      const existingSchool = await this.schoolRepository.findById(schoolId);
      if (!existingSchool) {
        throw new Error("School not found");
      }

      await this.schoolRepository.delete(schoolId);

      return {
        success: true,
        message: "School deleted successfully",
        data: null
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async getByCity(city) {
    try {
      if (!city) {
        throw new Error("City is required");
      }

      const schools = await this.schoolRepository.findByCity(city);

      return {
        success: true,
        message: `Schools in ${city} retrieved successfully`,
        data: schools,
        count: schools.length
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null,
        count: 0
      };
    }
  }
}

export default SchoolService;
