import { ComponentProps } from 'react';

import { Link } from 'expo-router';

export const ExternalLink = (props: ComponentProps<typeof Link>) => (
  <Link {...props} />
);
