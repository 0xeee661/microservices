
import { Catch, RpcExceptionFilter, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {

    const ctx = host.switchToRpc();
    const response = ctx.getContext();

    const rpcError = exception.getError();


    if (typeof rpcError === 'object' && 'status' in rpcError
      && 'message' in rpcError
    ) {
      const status = isNaN(rpcError.status as number) ? 401 : rpcError.status;
      return response.status(status).json(rpcError)
    }

    response.status(400).json({
      status: 400,
      message: rpcError,
    })
  }
}
