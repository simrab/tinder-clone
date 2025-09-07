import styles from './Loader.module.css';

type LoaderProps = {
  isLoading?: boolean;
};

export function Loader({ isLoading = false }: LoaderProps) {
  return (
    <>
      {isLoading && (
        <div
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          data-testid="loader"
        >
          <div className="relative flex justify-center">
            <div
              data-testid="pulse"
              className={[
                'h-[50px] w-[50px] bg-red-400 rounded-full',
                styles.pulse,
              ].join(' ')}
            ></div>
          </div>
        </div>
      )}
    </>
  );
}
