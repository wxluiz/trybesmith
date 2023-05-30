type ServiceResponseSuccess<T> = {
  status: 'OK' | 'CREATED'
  data: T
};

type ServiceResponseError = {
  status: 'UNAUTHORIZED' | 'NOT_FOUND' | 'INVALID_DATA'
  data: {
    message: string
  }
};

export type ServiceResponse<T> = ServiceResponseSuccess<T> | ServiceResponseError;