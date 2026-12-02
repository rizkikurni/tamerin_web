<?php

namespace App\Http\Requests;

use App\Models\Transaction;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class UpdateTransactionDateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $transaction = $this->route('transaction');

        return $transaction instanceof Transaction
            && ($this->user()?->can('updateDate', $transaction) ?? false);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'transacted_on' => ['required', 'date_format:Y-m-d'],
        ];
    }

    public function transactedOn(): string
    {
        return $this->string('transacted_on')->trim()->toString();
    }

    public function requestId(): string
    {
        $requestId = $this->header('X-Request-ID');

        return is_string($requestId) && $requestId !== ''
            ? Str::limit($requestId, 64, '')
            : (string) Str::uuid();
    }
}
