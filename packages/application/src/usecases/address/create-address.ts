import type {
  Address,
  AddressRepositoryCreateInput,
  IAddressRepository
} from "@ext/domain";

export class CreateAddressUseCase {
  constructor(private readonly repo: IAddressRepository) {}

  async execute(input: AddressRepositoryCreateInput): Promise<{ id: Address["id"] }> {
    const address = await this.repo.create(input);
    return { id: address.id };
  }
}
