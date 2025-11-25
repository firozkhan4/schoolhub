import Repository from './repository.js';
import { School } from '../models/index.js';


class SchoolRepository extends Repository {
  constructor() {
    super(School)
  }
  async findByEmail(email, options = {}) {
    // Input validation
    if (!email || typeof email !== 'string') {
      return {
        success: false,
        error: 'Valid email is required'
      };
    }

    try {
      const query = { email: email.toLowerCase().trim() };
      const result = await this.model.findOne(query, options);

      if (!result) {
        return {
          success: false,
          error: `${this.model.name} not found with email: ${email}`,
          code: 'NOT_FOUND'
        };
      }

      return { success: true, data: result };

    } catch (error) {
      console.error(`Find by email error for ${email}:`, error);

      return {
        success: false,
        error: 'Database query failed',
        details: error.message,
        code: 'DATABASE_ERROR'
      };
    }
  }

  async findByAffiliationNo(affiliationNo, options = {}) {
    // Input validation
    if (!affiliationNo || affiliationNo.toString().trim() === '') {
      return {
        success: false,
        error: 'Valid affiliation number is required',
        code: 'VALIDATION_ERROR'
      };
    }

    try {
      // Normalize affiliation number (remove whitespace, convert to string)
      const normalizedAffiliationNo = affiliationNo.toString().trim();

      const query = { affiliationNo: normalizedAffiliationNo };
      const result = await this.model.findOne(query, options);

      if (!result) {
        return {
          success: false,
          error: `School not found with affiliation number: ${normalizedAffiliationNo}`,
          code: 'NOT_FOUND'
        };
      }

      return {
        success: true,
        data: result,
        message: 'School found successfully'
      };

    } catch (error) {
      console.error(`Find by affiliation number error:`, error);

      return {
        success: false,
        error: 'Database query failed',
        details: error.message,
        code: 'DATABASE_ERROR'
      };
    }
  }

}


export default SchoolRepository;
