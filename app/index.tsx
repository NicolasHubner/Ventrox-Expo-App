import { Redirect } from 'expo-router';

const Index = () => (
  // Redirect to onboarding by default
  <Redirect href='/(container)/(app)/(public)/onboarding' />
);

export default Index;
