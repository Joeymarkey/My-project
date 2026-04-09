/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type StudentStatus = 'Active' | 'On Leave' | 'Graduated' | 'Withdrawn';

/**
 * Represents a Student in the system.
 * Demonstrates Class & Object concepts.
 */
export class Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
  enrollmentYear: number;
  gpa: number;
  status: StudentStatus;

  constructor(
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    major: string,
    enrollmentYear: number,
    gpa: number,
    status: StudentStatus = 'Active'
  ) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.major = major;
    this.enrollmentYear = enrollmentYear;
    this.gpa = gpa;
    this.status = status;
  }

  /**
   * Returns the full name of the student.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  /**
   * Returns a plain object representation of the student for React state.
   */
  toPlainObject() {
    return {
      id: this.id,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      major: this.major,
      enrollmentYear: this.enrollmentYear,
      gpa: this.gpa,
      status: this.status,
      fullName: this.getFullName(),
    };
  }
}

export interface StudentData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
  enrollmentYear: number;
  gpa: number;
  status: StudentStatus;
  fullName: string;
}
