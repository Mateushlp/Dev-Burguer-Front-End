import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(
  "pk_test_51RoDpQRsna5iMI2k1bzcAOOi3HvWa1bxK5JjNpVnG6fhv4oTGVj2RbDTBhVzlJ7OHD6tq3hVCCxDXc3lstuNshAT00ER8JF4Pv",
);

export default stripePromise;
