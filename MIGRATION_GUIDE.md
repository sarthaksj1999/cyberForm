# MongoDB to MySQL Migration Guide

This document provides a comprehensive guide for migrating your application from MongoDB/Mongoose to MySQL/Sequelize.

## 📋 Migration Overview

### What Was Changed

1. **Database Layer**: Replaced MongoDB with MySQL using Sequelize ORM
2. **Models**: Updated all Sequelize models to match exact database schema
3. **Service Layer**: Updated all CRUD operations to use Sequelize syntax
4. **API Routes**: Updated all API endpoints to use new field names and Sequelize queries
5. **Environment Configuration**: Added MySQL connection settings

### Field Name Changes

The migration involves changing from camelCase (JavaScript convention) to snake_case (database convention):

| Old (MongoDB/camelCase) | New (MySQL/snake_case) |
| ----------------------- | ---------------------- |
| `userId`                | `user_id`              |
| `uniqueId`              | `unique_id`            |
| `businessQuestionId`    | `business_question_id` |
| `assessmentId`          | `assessment_id`        |
| `securityId`            | `security_id`          |
| `stepCompleted`         | `step_completed`       |
| `createdAt`             | `created_at`           |
| `updatedAt`             | `updated_at`           |

## 🗃️ Database Schema

### MySQL Tables Created

1. **users** - User authentication and profile data
2. **business_questions** - Business questionnaire responses with 50+ individual fields
3. **assessments** - Security assessment data and file uploads
4. **security_questions** - Security questionnaire with 25+ fields
5. **reports** - Risk analysis reports with financial calculations
6. **resume_steps** - Multi-step form progress tracking
7. **contact_pen_test** - Penetration testing contact information

## 🔧 Environment Setup

### 1. Database Configuration

Update your `.env` file with MySQL settings:

```env
# MySQL Database Configuration
DATABASE_URL=mysql://root:@localhost:3306/cyber_insurance

# Alternative individual components
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=cyber_insurance

# JWT Configuration
JWT_SECRET=your_jwt_secret

# SMTP Configuration
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Application Environment
NODE_ENV=development
```

### 2. MySQL Database Setup

1. Install MySQL Server on your machine
2. Create the `cyber_insurance` database:
   ```sql
   CREATE DATABASE cyber_insurance;
   ```
3. Import the provided schema from `cyber_insurance.sql`:
   ```bash
   mysql -u root -p cyber_insurance < cyber_insurance.sql
   ```

## 📊 Data Migration Process

### Automatic Migration Script

We've created a comprehensive migration script (`migrate-data.js`) that will transfer all your existing MongoDB data to MySQL.

#### Running the Migration

```bash
# Test database connection first
npm run test-db

# Run the full migration
npm run migrate
```

#### What the Migration Script Does

1. **Connects to both databases** (MongoDB source, MySQL destination)
2. **Reads all existing data** from MongoDB collections
3. **Transforms data structure** from nested objects to individual columns
4. **Handles field name conversion** from camelCase to snake_case
5. **Preserves timestamps** and relationships
6. **Skips duplicate records** (safe to run multiple times)
7. **Provides detailed logging** of the migration process

#### Migration Order

The script migrates data in this order to respect foreign key relationships:

1. Users
2. Business Questions
3. Assessments
4. Security Questions
5. Reports
6. Resume Steps
7. Contact Pen Test

### Manual Migration (Alternative)

If you prefer manual migration or need to customize the process:

1. Export data from MongoDB:

   ```javascript
   // Example for exporting users
   mongoexport --db cyber --collection users --out users.json
   ```

2. Transform the data structure to match MySQL schema
3. Import using the Sequelize models in your application

## 🔄 Code Changes Summary

### Service Layer Updates

**File**: `src/app/utils/services/formservices.js`

- Updated all database queries to use Sequelize syntax
- Changed field names from camelCase to snake_case
- Replaced MongoDB `findOneAndUpdate` with Sequelize `upsert`
- Updated error handling for Sequelize-specific errors

**File**: `src/app/utils/services/authService.js`

- Updated user authentication to use Sequelize User model
- Changed MongoDB operators to Sequelize operators
- Updated JWT payload to use `id` instead of `_id`

**File**: `src/app/utils/services/reportService.js`

- Updated report saving to use Sequelize syntax
- Changed field names to match database schema

### API Route Updates

**Updated Routes**:

- `/api/auth/verify-otp` - User authentication
- `/api/submit/business-questions` - Business form submission
- `/api/get/user-forms` - Retrieve user form data
- `/api/get/current-step` - Get current progress
- `/api/get/user-reports` - Retrieve user reports
- `/api/get/get_old_data` - Get existing form data
- `/api/submit/save_exit` - Save and exit functionality

**Key Changes**:

- MongoDB `find()` → Sequelize `findAll()`
- MongoDB `findOne()` → Sequelize `findOne()`
- MongoDB `findOneAndUpdate()` → Sequelize `upsert()`
- Query conditions: `{ userId }` → `{ where: { user_id } }`
- Field access: `record.uniqueId` → `record.unique_id`

### Model Updates

All Sequelize models have been updated to match the exact database schema:

**Key Features**:

- Proper field mapping with `field: 'snake_case_name'`
- Data type specifications matching MySQL columns
- Index definitions for performance
- Timestamp configuration with custom field names
- Validation rules and constraints

## 🧪 Testing

### Database Connection Test

```bash
npm run test-db
```

This will:

- Test MySQL connection
- Verify all models sync correctly
- Create a test user record
- Clean up test data

### API Testing

After migration, test key endpoints:

1. **Authentication Flow**:

   ```bash
   POST /api/auth/generate-otp
   POST /api/auth/verify-otp
   ```

2. **Form Submission**:

   ```bash
   POST /api/submit/business-questions
   POST /api/submit/assessment
   POST /api/submit/security-questions
   ```

3. **Data Retrieval**:
   ```bash
   GET /api/get/user-forms
   GET /api/get/current-step
   ```

## 🔍 Troubleshooting

### Common Issues

1. **Connection Errors**:

   - Verify MySQL is running
   - Check database credentials in `.env`
   - Ensure database `cyber_insurance` exists

2. **Migration Errors**:

   - Check MongoDB connection string
   - Verify all required collections exist in source
   - Review field mapping in migration script

3. **API Errors**:
   - Check for remaining camelCase field references
   - Verify JWT token payload structure
   - Test with Sequelize query syntax

### Debug Mode

Enable Sequelize logging by setting `NODE_ENV=development` to see all SQL queries.

## 📈 Performance Considerations

### Indexes

The migration includes these indexes for optimal performance:

- User email (unique)
- Unique IDs for all form tables
- User ID for faster lookups
- Composite indexes for common query patterns

### Query Optimization

- Use `attributes` parameter to select only needed fields
- Implement proper pagination for large datasets
- Use `include` for efficient joins instead of separate queries

## 🚀 Deployment

### Production Checklist

1. **Database Setup**:

   - Configure production MySQL server
   - Import schema using `cyber_insurance.sql`
   - Set up proper user permissions

2. **Environment Variables**:

   - Update production `.env` with MySQL credentials
   - Ensure JWT_SECRET is secure
   - Configure SMTP settings

3. **Migration**:

   - Run migration script in production environment
   - Verify data integrity
   - Test critical functionality

4. **Monitoring**:
   - Set up database monitoring
   - Monitor application logs for errors
   - Implement health checks

## 📚 Additional Resources

- [Sequelize Documentation](https://sequelize.org/docs/v6/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)

## 🆘 Support

If you encounter issues during migration:

1. Check the migration logs for specific error messages
2. Verify database schema matches the provided SQL file
3. Test individual components (database connection, models, API routes)
4. Review field name mappings in the troubleshooting section

The migration script is designed to be safe and can be run multiple times without duplicating data.
