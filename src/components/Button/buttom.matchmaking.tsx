import { Box, Button, ButtonText } from '@components';

export const ButtonMatchmaking = ({
  onPress,
  title,
}: {
  onPress: () => void;
  title: string;
}) => (
  <Box className='mb-6'>
    <Button size='xl' onPress={onPress} className='h-14 rounded-full bg-white'>
      <ButtonText className='text-base font-semibold text-black'>
        {title}
      </ButtonText>
    </Button>
  </Box>
);
