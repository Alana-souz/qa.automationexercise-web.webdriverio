import { faker } from '@faker-js/faker';

/**
 * Generate a new fake user for registration
 */
export function generateNewFakeUser() {
    return {
        name: faker.person.firstName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        day: '10',
        month: 'June',
        year: '1995',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        company: faker.company.name(),
        address1: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        country: 'United States',
        state: faker.location.state(),
        city: faker.location.city(),
        zipcode: faker.location.zipCode(),
        mobileNumber: faker.phone.number('##########')
    };
}
